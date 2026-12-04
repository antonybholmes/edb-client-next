msg=$1 #"Bug fixes and updates."
type="Fix"
branch="dev"

if [[ -z "${msg}" ]]
then
	msg="Bug fixes and updates."
fi


OPTSTRING="t:m:b:"

while getopts ${OPTSTRING} opt
do
	case ${opt} in
  	t)
    	type=$OPTARG
      	;;
	m)
    	msg=$OPTARG
      	;;
	b)
      	branch=$OPTARG
      	;;
    ?)
      echo "Invalid option: -${OPTARG}."
      exit 1
      ;;
  esac
done

echo "${type}: ${msg}"
echo ${branch}

# pnpm update-version

./base_commit.sh -t "${type}" -m "${msg}" -b dev

#git switch main
#git merge dev -m "${type}: ${msg}" -X theirs
#git checkout dev -- version.json

# force main to match dev
git reset --hard dev
git push --force-with-lease origin main

#git push -u origin main
./base_commit.sh -t "${type}" -m "${msg}" -b main

git switch dev
