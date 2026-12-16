import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gn32j-bgc.css';
import '../../css/c/ckchh5b6r.css';
import '../../css/n/no6xphtib.css';
import '../../css/v/vez5robmw.css';
import '../../css/i/ii3u-h2bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gn32j-bgc wm-shadow"/><path class="ckchh5b6r wm-shadow"/><path class="no6xphtib"/><path class="vez5robmw"/><path class="ii3u-h2bg"/></g>`,
		"fallback": "withicons-brutal:folder-archive",
	});
}

export default Component;
