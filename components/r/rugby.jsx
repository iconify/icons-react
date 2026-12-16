import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mwcxu-bvd.css';
import '../../css/b/bst0v1l5x.css';
import '../../css/e/edyq-jb6y.css';
import '../../css/w/wcp3jdpks.css';
import '../../css/q/q37xp3n4j.css';
import '../../css/q/qwtdcqb3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mwcxu-bvd wm-k"/><path class="bst0v1l5x wm-k"/><path class="edyq-jb6y wm-k"/><path class="wcp3jdpks wm-k"/><path class="q37xp3n4j wm-shine"/><path class="qwtdcqb3a wm-a"/></g>`,
		"fallback": "withicons-anime:rugby",
	});
}

export default Component;
