import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fplg8fkuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fplg8fkuz"/>`,
		"fallback": "vadivam:ice-skate",
	});
}

export default Component;
