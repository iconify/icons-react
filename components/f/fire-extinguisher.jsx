import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x9sfooctd.css';
import '../../css/h/hqo9y8b4h.css';
import '../../css/o/oxybwl9kg.css';
import '../../css/b/bhroggf5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k x9sfooctd"/><path class="hqo9y8b4h wm-k"/><path class="oxybwl9kg wm-k"/><path class="bhroggf5z wm-a"/>`,
		"fallback": "withicons-bauhaus:fire-extinguisher",
	});
}

export default Component;
