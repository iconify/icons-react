import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/t/t0o51nbra.css';
import '../../css/l/li9hisbnl.css';
import '../../css/a/atx6k8bdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="t0o51nbra"/><path class="li9hisbnl"/><path class="atx6k8bdo"/></g>`,
		"fallback": "kubai-line:chart-bar",
	});
}

export default Component;
