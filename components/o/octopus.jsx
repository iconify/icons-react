import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bztfpq54r.css';
import '../../css/a/ash8l3bie.css';
import '../../css/k/keu1r-c1o.css';
import '../../css/r/rewe7pbwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bztfpq54r wm-a"/><path class="ash8l3bie wm-k"/><path class="keu1r-c1o wm-k"/><path class="rewe7pbwp wm-k"/>`,
		"fallback": "withicons-bauhaus:octopus",
	});
}

export default Component;
