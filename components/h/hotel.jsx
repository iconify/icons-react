import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rz9hcwijy.css';
import '../../css/m/mbhc3dbbi.css';
import '../../css/q/qgywqhn8u.css';
import '../../css/d/dr6nyhb0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rz9hcwijy"/><path class="mbhc3dbbi"/><path class="qgywqhn8u"/><path class="dr6nyhb0u"/></g>`,
		"fallback": "kubai-line:hotel",
	});
}

export default Component;
