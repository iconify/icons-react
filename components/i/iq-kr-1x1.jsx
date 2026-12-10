import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/s/s-14y9bsj.css';
import '../../css/v/vxfh4e_4f.css';
import '../../css/r/rfcoz2dtc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="s-14y9bsj"/><path class="vxfh4e_4f"/><path class="rfcoz2dtc"/>`,
		"fallback": "flag:iq-kr-1x1",
	});
}

export default Component;
