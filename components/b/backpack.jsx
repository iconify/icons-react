import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b1kmzfbqn.css';
import '../../css/l/lj26rnb5z.css';
import '../../css/f/fqpm-9b7w.css';
import '../../css/j/jlheohbqw.css';
import '../../css/f/fu7oxbc-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="b1kmzfbqn wm-shadow"/><path class="lj26rnb5z wm-shadow"/><path class="fqpm-9b7w"/><path class="jlheohbqw"/><path class="fu7oxbc-k"/></g>`,
		"fallback": "withicons-brutal:backpack",
	});
}

export default Component;
