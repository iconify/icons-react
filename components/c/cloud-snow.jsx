import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/crtmj-00s.css';
import '../../css/h/hr5199fca.css';
import '../../css/q/qw7hfibha.css';
import '../../css/u/uvl4sbc-a.css';
import '../../css/b/bj6_m_bzl.css';
import '../../css/w/wjpk3wbrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="crtmj-00s"/><path class="hr5199fca"/><path class="qw7hfibha"/><path class="uvl4sbc-a"/><path class="bj6_m_bzl"/><path class="wjpk3wbrg"/></g>`,
		"fallback": "fmicon:cloud-snow",
	});
}

export default Component;
