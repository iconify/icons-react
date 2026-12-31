import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hrehj9b1z.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hrehj9b1z"/>`,
		"fallback": "devicon-plain:paraview-wordmark",
	});
}

export default Component;
