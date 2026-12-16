import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/btoxjwtnv.css';
import '../../css/w/wi31a6q4m.css';
import '../../css/j/j166_ubbc.css';
import '../../css/g/ghj72k_qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="btoxjwtnv wm-k"/><path class="wi31a6q4m wm-a"/><path class="j166_ubbc wm-a"/><path class="ghj72k_qs wm-k"/>`,
		"fallback": "withicons-bauhaus:hot-dog",
	});
}

export default Component;
