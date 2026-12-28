import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-ojhnfkp.css';
import '../../css/o/okzbjbcfv.css';
import '../../css/e/e582f1u6a.css';
import '../../css/g/gc1ic58dj.css';
import '../../css/m/md34l6b5q.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-ojhnfkp"/><path class="okzbjbcfv"/><path class="e582f1u6a"/><path class="gc1ic58dj"/><path class="md34l6b5q"/>`,
		"fallback": "devicon:wagtail-wordmark",
	});
}

export default Component;
