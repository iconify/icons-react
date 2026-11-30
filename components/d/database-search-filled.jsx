import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uf_fcbcmv.css';
import '../../css/p/pvxavzbsj.css';
import '../../css/i/iu9ih40_r.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/j/jwoye9ybp.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/k/k3q5k9c3e.css';
import '../../css/d/d_6cxy7fp.css';
import '../../css/l/l4ex_ybmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzim6Sbtv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uf_fcbcmv"/></mask><g mask="url(#SVGzim6Sbtv)"><path class="pvxavzbsj"/><path class="iu9ih40_r"/><path class="n73pbuwgr"/><path class="jwoye9ybp"/><path class="apiw5qbyf"/></g><path class="k3q5k9c3e"/><path class="d_6cxy7fp"/><path class="l4ex_ybmo"/></g>`,
		"fallback": "kineticons:database-search-filled",
	});
}

export default Component;
