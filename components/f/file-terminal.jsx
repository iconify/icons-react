import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/f/fxkf5gb0u.css';
import '../../css/y/yfsby8b8q.css';
import '../../css/m/mgzaiiz8n.css';
import '../../css/d/dm7y8zbrv.css';
import '../../css/j/ju7npbcup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="fxkf5gb0u"/><path class="yfsby8b8q"/><path class="mgzaiiz8n"/><path class="dm7y8zbrv"/><path class="ju7npbcup"/></g>`,
		"fallback": "withicons-retro:file-terminal",
	});
}

export default Component;
