import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzywp2bbn.css';
import '../../css/e/egk5eo9fd.css';
import '../../css/v/v6oy_kb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzywp2bbn"/><path class="egk5eo9fd"/><path class="v6oy_kb6c"/>`,
		"fallback": "pikaicons:youtube-contrast",
	});
}

export default Component;
