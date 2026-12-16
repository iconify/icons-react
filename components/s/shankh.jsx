import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/odl6l4jby.css';
import '../../css/u/usqemoblp.css';
import '../../css/s/spl7-x-pm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="odl6l4jby wm-k"/><path class="usqemoblp wm-a"/><path class="spl7-x-pm wm-a"/>`,
		"fallback": "withicons-bauhaus:shankh",
	});
}

export default Component;
