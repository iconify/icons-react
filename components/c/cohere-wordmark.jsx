import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p4ydjqa8r.css';
import '../../css/t/t3l6nz6dc.css';
import '../../css/k/kk100x9nw.css';
import '../../css/b/bqcfmhn6a.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p4ydjqa8r"/><path class="t3l6nz6dc"/><path class="kk100x9nw"/><path class="bqcfmhn6a"/>`,
		"fallback": "devicon:cohere-wordmark",
	});
}

export default Component;
