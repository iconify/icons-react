import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogklg204n.css';
import '../../css/a/a5qsefbhi.css';
import '../../css/j/j-439ubjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogklg204n"/><path class="a5qsefbhi"/><path class="j-439ubjr"/>`,
		"fallback": "pikaicons:layout-grid-stack-down-solid",
	});
}

export default Component;
