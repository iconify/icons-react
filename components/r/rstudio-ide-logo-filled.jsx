import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u32k6rn8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u32k6rn8z"/>`,
		"fallback": "kineticons:rstudio-ide-logo-filled",
	});
}

export default Component;
