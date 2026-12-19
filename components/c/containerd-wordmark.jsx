import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y6d85ga4b.css';
import '../../css/t/tn61imb1u.css';
import '../../css/x/xv0g_nlpv.css';
import '../../css/c/ccrlj7hql.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y6d85ga4b"/><path class="tn61imb1u"/><path class="xv0g_nlpv"/><path class="ccrlj7hql"/>`,
		"fallback": "devicon:containerd-wordmark",
	});
}

export default Component;
