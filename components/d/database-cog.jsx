import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j29rpbo1d.css';
import '../../css/e/euf9e6btz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j29rpbo1d"/><path class="euf9e6btz"/></g>`,
		"fallback": "vadivam:database-cog",
	});
}

export default Component;
