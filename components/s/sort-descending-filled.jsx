import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/ug3z9lush.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/g/gyhn2rx9u.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxiRZGbmK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ug3z9lush"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k6nj2fbya"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gyhn2rx9u"/></g></mask><rect mask="url(#SVGxiRZGbmK)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:sort-descending-filled",
	});
}

export default Component;
