import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/anxt6zb1k.css';
import '../../css/g/g9uk_obxj.css';
import '../../css/e/e4op5v7su.css';
import '../../css/a/a6qntjvwm.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/prrnmkbri.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<filter id="SVGXuWUlbPJ" width="1.459" height="1.434" x="-.278" y="-.299"><feGaussianBlur stdDeviation="18.1"/></filter><path filter="url(#SVGXuWUlbPJ)" class="anxt6zb1k"/><path class="g9uk_obxj"/><path class="e4op5v7su"/><linearGradient id="SVGaA9NPeYl" x1="198.7" x2="215.9" y1="28.3" y2="328.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="a6qntjvwm"/><stop offset="1" class="stui2mbih"/></linearGradient><path fill="url(#SVGaA9NPeYl)" class="prrnmkbri"/>`,
		"fallback": "selfhst:dnsmasq",
	});
}

export default Component;
