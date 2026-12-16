import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dro2rjb1l.css';
import '../../css/n/nmem9-ehy.css';
import '../../css/j/jatyvey3w.css';
import '../../css/v/vqxwl2uzq.css';
import '../../css/o/od9olabio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dro2rjb1l wm-k"/><path class="nmem9-ehy wm-k"/><path class="jatyvey3w wm-a"/><path class="vqxwl2uzq wm-a"/><path class="od9olabio wm-a"/>`,
		"fallback": "withicons-bauhaus:cupid-bow",
	});
}

export default Component;
