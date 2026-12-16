import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mnp5uk6-t.css';
import '../../css/o/o4ahp3bgf.css';
import '../../css/i/i3hdpr7zf.css';
import '../../css/z/zjzzqeb5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mnp5uk6-t"/><path class="o4ahp3bgf"/><path class="i3hdpr7zf"/><path class="zjzzqeb5x"/></g>`,
		"fallback": "withicons-bauhaus:tram-front",
	});
}

export default Component;
