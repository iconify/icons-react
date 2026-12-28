import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/utfye5bfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="utfye5bfw"/>`,
		"fallback": "vadivam:house-crack-ground",
	});
}

export default Component;
