import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f1iprnb1m.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/s/s2tk5eb2l.css';
import '../../css/p/p2eermexk.css';
import '../../css/f/f-5688buf.css';
import '../../css/s/s2qs7elbu.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><clipPath id="SVGZoARhb6Q"><path class="f1iprnb1m"/></clipPath></defs><g clip-path="url(#SVGZoARhb6Q)" transform="matrix(4 0 0 4 -40 0)" class="nv9qcacyl"><path class="s2tk5eb2l"/><path class="p2eermexk"/><path class="f-5688buf"/><path class="s2qs7elbu"/></g>`,
		"fallback": "flag:tz-4x3",
	});
}

export default Component;
