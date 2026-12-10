import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k2vxnblyk.css';
import '../../css/v/vhcyn02em.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><path id="SVGkshJweqs" class="k2vxnblyk"/></defs><path class="vhcyn02em"/><use width="30" height="20" href="#SVGkshJweqs" transform="matrix(71.9991 0 0 72 120 120)"/><use width="30" height="20" href="#SVGkshJweqs" transform="rotate(239 133.7 -44)scale(23.99992 23.99978)"/><use width="30" height="20" href="#SVGkshJweqs" transform="rotate(-98.1 185.6 -77)scale(24 23.9997)"/><use width="30" height="20" href="#SVGkshJweqs" transform="rotate(-74 255.4 -107)scale(23.99998 23.99972)"/><use width="30" height="20" href="#SVGkshJweqs" transform="rotate(-51.3 344.8 -141.8)scale(23.99989 23.99982)"/>`,
		"fallback": "flag:cn-4x3",
	});
}

export default Component;
