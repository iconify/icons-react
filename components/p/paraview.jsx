import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/raa67kbpy.css';
import '../../css/o/o8t-r2gha.css';
import '../../css/l/lgpc70bvo.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="raa67kbpy"/><path class="o8t-r2gha"/><path class="lgpc70bvo"/>`,
		"fallback": "devicon:paraview",
	});
}

export default Component;
