import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ih689acdm.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ih689acdm"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:grammerly-broken",
	});
}

export default Component;
