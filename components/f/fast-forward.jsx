import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lvbhtgbrf.css';
import '../../css/g/gzu4aku3y.css';
import '../../css/h/h9geakb7i.css';
import '../../css/e/e6g3sxxto.css';
import '../../css/a/a0784yb3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="lvbhtgbrf wm-shadow"/><path class="gzu4aku3y wm-shadow"/><path class="h9geakb7i"/><path class="e6g3sxxto"/><path class="a0784yb3y"/></g>`,
		"fallback": "withicons-brutal:fast-forward",
	});
}

export default Component;
