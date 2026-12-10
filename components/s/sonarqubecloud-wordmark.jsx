import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qouod8sci.css';
import '../../css/d/dzqnntd5n.css';
import '../../css/m/mrdp7zg3t.css';
import '../../css/w/w5deh43hm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qouod8sci"/><path class="dzqnntd5n"/><path class="mrdp7zg3t"/><path class="w5deh43hm"/>`,
		"fallback": "devicon:sonarqubecloud-wordmark",
	});
}

export default Component;
