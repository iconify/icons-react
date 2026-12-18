import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v7ktr6l0a.css';
import '../../css/d/dgjuzrbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v7ktr6l0a"/><path class="dgjuzrbfh"/>`,
		"fallback": "pikaicons:information-circle-contrast",
	});
}

export default Component;
