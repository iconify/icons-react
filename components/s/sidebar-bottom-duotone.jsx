import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zlgqt2g2x.css';
import '../../css/q/qqsrt-bnt.css';
import '../../css/g/g7ioaebom.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/s/s3k6jmi6m.css';
import '../../css/e/eu75bzb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zlgqt2g2x"/><path class="qqsrt-bnt"/><path class="g7ioaebom"/></g><path class="gwzo1cc5g"/><path class="s3k6jmi6m"/><path class="eu75bzb7v"/></g>`,
		"fallback": "fmicon:sidebar-bottom-duotone",
	});
}

export default Component;
