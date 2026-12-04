import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n9advcbul.css';
import '../../css/e/ehwd2nlol.css';
import '../../css/l/l5mfd2bpp.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n9advcbul"/><path class="ehwd2nlol"/><path class="l5mfd2bpp"/>`,
		"fallback": "devicon:livekit",
	});
}

export default Component;
