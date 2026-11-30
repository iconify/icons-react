import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bs5vd01ch.css';
import '../../css/g/gjs6zqb7z.css';
import '../../css/r/rzomu099o.css';
import '../../css/v/vlbhumbdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bs5vd01ch"/><path class="gjs6zqb7z"/><path class="rzomu099o"/><path class="vlbhumbdf"/><path class="bs5vd01ch"/></g>`,
		"fallback": "kineticons:popcorn-duotone",
	});
}

export default Component;
