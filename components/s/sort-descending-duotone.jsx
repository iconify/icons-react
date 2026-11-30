import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hr2odxbdd.css';
import '../../css/z/z14bigyem.css';
import '../../css/o/oddmp6u5n.css';
import '../../css/u/ug3z9lush.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/g/gyhn2rx9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hr2odxbdd"/><path class="z14bigyem"/><path class="oddmp6u5n"/><path class="ug3z9lush"/><path class="k6nj2fbya"/><path class="gyhn2rx9u"/></g>`,
		"fallback": "kineticons:sort-descending-duotone",
	});
}

export default Component;
