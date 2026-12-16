import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a950dcc7p.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bta7z7b6i.css';
import '../../css/s/sr3a9wtqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a950dcc7p secondary"/><g class="dt0cm9dhy primary"><path class="bta7z7b6i"/><path class="sr3a9wtqy"/></g>`,
		"fallback": "iconaut:fedora-duo",
	});
}

export default Component;
