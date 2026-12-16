import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oae8gbbyv.css';
import '../../css/g/gqm-7lkpv.css';
import '../../css/b/bkeesv7pq.css';
import '../../css/h/h7ba-bb4d.css';
import '../../css/g/gqrvgzb2v.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oae8gbbyv"/><path class="gqm-7lkpv"/><path class="bkeesv7pq"/><path class="h7ba-bb4d"/><path class="gqrvgzb2v"/>`,
		"fallback": "selfhst:oscova-agents-dark",
	});
}

export default Component;
