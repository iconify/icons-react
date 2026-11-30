import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pxjwqg17d.css';
import '../../css/i/ioquswrux.css';
import '../../css/c/c-xjqg92t.css';
import '../../css/p/p2hdbu2-v.css';
import '../../css/h/hwqn26haq.css';
import '../../css/o/op6zivo_x.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pxjwqg17d"/><path class="ioquswrux"/><path class="c-xjqg92t"/><path class="p2hdbu2-v"/><path class="hwqn26haq"/><path class="op6zivo_x"/><path class="apiw5qbyf"/></g>`,
		"fallback": "kineticons:database-x",
	});
}

export default Component;
