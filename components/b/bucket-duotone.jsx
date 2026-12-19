import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wu3e2zbqi.css';
import '../../css/f/fne5k8v6o.css';
import '../../css/v/v026g4akn.css';
import '../../css/x/xhptb9j2g.css';
import '../../css/a/a5by8dqxd.css';
import '../../css/a/aw0tct3pc.css';
import '../../css/t/twdy9dbcj.css';
import '../../css/l/lnjmnt9ds.css';
import '../../css/q/qr65mdb3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wu3e2zbqi"/><path class="fne5k8v6o"/><path class="v026g4akn"/><path class="xhptb9j2g"/></g><path class="a5by8dqxd"/><path class="aw0tct3pc"/><path class="twdy9dbcj"/><path class="lnjmnt9ds"/><path class="qr65mdb3b"/></g>`,
		"fallback": "fmicon:bucket-duotone",
	});
}

export default Component;
