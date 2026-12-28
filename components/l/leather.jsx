import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/auywq81qb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="auywq81qb"/>`,
		"fallback": "vadivam:leather",
	});
}

export default Component;
