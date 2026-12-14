
import { makeStyles, Theme, createStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        root: {
            flexGrow: 1,
        },
    })
);

export default function Home() {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            Home page, whoo!
        </div>
    )
}