import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/seri0vq7r.css';
import '../../css/d/dzjh4ackz.css';
import '../../css/v/v45dh0btx.css';
import '../../css/r/rocaflb1b.css';
import '../../css/b/b22o5lbzn.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="seri0vq7r"/><path class="dzjh4ackz"/><path class="v45dh0btx"/><path class="rocaflb1b"/><path class="b22o5lbzn"/>`,
		"fallback": "devicon:wagtail",
	});
}

export default Component;
