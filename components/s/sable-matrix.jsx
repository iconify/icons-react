import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dcgz0gwdw.css';
import '../../css/q/qm684vbzq.css';
import '../../css/z/zwqk2vg2r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="dcgz0gwdw"/><path class="qm684vbzq"/><path class="zwqk2vg2r"/>`,
		"fallback": "selfhst:sable-matrix",
	});
}

export default Component;
