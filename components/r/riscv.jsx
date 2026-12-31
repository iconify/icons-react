import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vf-y34ueg.css';
import '../../css/q/qlty2hjpv.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vf-y34ueg"/><path class="qlty2hjpv"/>`,
		"fallback": "devicon:riscv",
	});
}

export default Component;
