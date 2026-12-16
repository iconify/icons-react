import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xn7eohbvc.css';
import '../../css/v/viqs91bng.css';
import '../../css/i/id8hbptmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wm-k xn7eohbvc"/><path class="viqs91bng wm-a"/><path class="id8hbptmx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:trending-up-down",
	});
}

export default Component;
