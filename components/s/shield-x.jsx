import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ovst633mg.css';
import '../../css/q/qdpzagkxl.css';
import '../../css/n/nv1-debli.css';
import '../../css/b/bj0d4tenj.css';
import '../../css/p/pfeiboumi.css';
import '../../css/s/sgmwaacrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ovst633mg"/><path class="qdpzagkxl"/><path class="nv1-debli"/><path class="bj0d4tenj"/><path class="pfeiboumi"/><path class="sgmwaacrw"/></g>`,
		"fallback": "matita:shield-x",
	});
}

export default Component;
