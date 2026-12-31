import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/r/r4uaaccdm.css';
import '../../css/n/njz96dbsz.css';
import '../../css/f/f3l-_1w7x.css';
import '../../css/g/gpp_kpb2r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="r4uaaccdm"/><path class="njz96dbsz"/><path class="f3l-_1w7x"/><path class="gpp_kpb2r"/></g>`,
		"fallback": "circle-flags:my-13",
	});
}

export default Component;
