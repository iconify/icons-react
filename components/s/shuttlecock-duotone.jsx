import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ca63y9bta.css';
import '../../css/e/e18oudbyv.css';
import '../../css/h/hpfm8loff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ca63y9bta"/><path class="e18oudbyv"/><path class="hpfm8loff"/></g>`,
		"fallback": "lucide-extended:shuttlecock-duotone",
	});
}

export default Component;
