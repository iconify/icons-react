import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rahr9v8op.css';
import '../../css/h/hnvnrpmut.css';
import '../../css/s/s64oy5b5l.css';
import '../../css/c/c4n0wye9p.css';
import '../../css/q/qwuuesu-y.css';
import '../../css/h/hrlxhe0yk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rahr9v8op"/><path class="hnvnrpmut"/><path class="s64oy5b5l"/></g><path class="c4n0wye9p"/><path class="qwuuesu-y"/><path class="hrlxhe0yk"/></g>`,
		"fallback": "fmicon:forward-item-duotone",
	});
}

export default Component;
