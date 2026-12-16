import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m1g2ioj7v.css';
import '../../css/b/bl3i94bzo.css';
import '../../css/l/lku_68zcw.css';
import '../../css/j/j494e9jjl.css';
import '../../css/u/uzpsy0t7d.css';
import '../../css/m/m4zrjfb3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="m1g2ioj7v wm-shadow"/><path class="bl3i94bzo wm-shadow"/><path class="lku_68zcw"/><path class="j494e9jjl"/><path class="uzpsy0t7d"/><path class="m4zrjfb3z"/></g>`,
		"fallback": "withicons-brutal:blinds",
	});
}

export default Component;
