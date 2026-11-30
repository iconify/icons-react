import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qwm19cbhs.css';
import '../../css/x/xjsvjlbvy.css';
import '../../css/e/e67vv6jfa.css';
import '../../css/g/gy-44g28i.css';
import '../../css/q/qj3k4w0sx.css';
import '../../css/q/qu36j2bag.css';
import '../../css/s/sjot3p-qh.css';
import '../../css/g/gvrt4uy8i.css';
import '../../css/a/aoxrbobxu.css';
import '../../css/x/xcmv4p3wu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qwm19cbhs"/><path class="xjsvjlbvy"/><path class="e67vv6jfa"/><path class="gy-44g28i"/><path class="qj3k4w0sx"/><path class="qu36j2bag"/><path class="sjot3p-qh"/><path class="gvrt4uy8i"/><path class="aoxrbobxu"/><path class="xcmv4p3wu"/></g>`,
		"fallback": "kineticons:fence-filled",
	});
}

export default Component;
