import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgr4r9b6a.css';
import '../../css/q/q4zkbbvnb.css';
import '../../css/f/fgai8oblb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgr4r9b6a"/><path class="q4zkbbvnb"/><path class="fgai8oblb"/>`,
		"fallback": "devicon:glpi",
	});
}

export default Component;
