import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/udsx6-bki.css';
import '../../css/e/ekgzxrzug.css';
import '../../css/c/c-v4unb4j.css';
import '../../css/c/ciudjhlwx.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="udsx6-bki"/><path class="ekgzxrzug"/><path class="c-v4unb4j"/><path class="ciudjhlwx"/>`,
		"fallback": "flag:st-1x1",
	});
}

export default Component;
