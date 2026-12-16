import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p0rzoqbop.css';
import '../../css/s/sfa18c3wp.css';
import '../../css/f/fbaqombtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="p0rzoqbop wm-shadow"/><path class="sfa18c3wp wm-shadow"/><path class="fbaqombtw"/></g>`,
		"fallback": "withicons-brutal:fishing-rod",
	});
}

export default Component;
