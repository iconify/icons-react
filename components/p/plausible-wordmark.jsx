import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vqz7flb0x.css';
import '../../css/t/t245-n7sy.css';
import '../../css/z/zu7ck6b0c.css';
import '../../css/p/pftcr2qmu.css';
import '../../css/m/ml-30vb-f.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGlaVokeYn" x1="7.73" x2="14.308" y1="60.117" y2="71.63" gradientUnits="userSpaceOnUse"><stop offset="0" class="vqz7flb0x"/><stop offset="1" class="t245-n7sy"/></linearGradient><linearGradient id="SVGhzithesP" x1="172.684" x2="454.236" y1="24.683" y2="422.031" gradientUnits="userSpaceOnUse"><stop offset="0" class="vqz7flb0x"/><stop offset="1" class="t245-n7sy"/></linearGradient></defs><path fill="url(#SVGlaVokeYn)" class="zu7ck6b0c"/><path fill="url(#SVGhzithesP)" class="pftcr2qmu"/><path class="ml-30vb-f"/>`,
		"fallback": "devicon:plausible-wordmark",
	});
}

export default Component;
