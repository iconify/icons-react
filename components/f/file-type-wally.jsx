import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bj0oorbji {
  d: path("M9 14.7s0 2-.3 2.7c-.6 1.4 1 3.4 2.7 1.3s-2.4-4-2.5-4");
}

.bsh9rbbbv {
  fill: var(--svg-color--f2c57e, #f2c57e);
}

.dcdaswwyk {
  fill: var(--svg-color--3f2419, #3f2419);
  d: path("M16.9 11.2c-.2 0-.5-.2-.5-.5v-1c0-.2.2-.5.5-.5c.2 0 .5.2.5.5v1.1c0 .3-.2.4-.5.4");
}

.dtbywnidy {
  fill: var(--svg-color--f2c57e, #f2c57e);
  d: path("m12.8 25.2l-.9 3.8s8.5 0 12-2.7s2.7-2.7 2.7-2.7L22.9 20z");
}

.dyaacn0ne {
  fill: var(--svg-color--3f2419, #3f2419);
  d: path("M11.4 10.8s-.4 0-.4-.4v-1c0-.2.2-.4.4-.4s.4.2.4.4v1c0 .2-.2.4-.4.4");
}

.gr4e1u1bz {
  fill: var(--svg-color--f2c57e, #f2c57e);
  d: path("M12.2 18.8s.8 1.1 1 2.9s-1.9 3.3 2 3.9c3.4.6 10.6-2.6 8.3-4.9c-1.5-1.5-2.5-2.7-2-5.6c1-3-3-4.7-3-4.7z");
}

.h3u_5ebdr {
  fill: var(--svg-color--bd704b, #bd704b);
  d: path("M12.1 6.6s4.2-1.8 7.4.9c0 0-.1-1.2-2.4-1.8c-1.5-.2-4.3-.2-5 .9m-.8 10.6a.3.2 0 1 0 .6 0a.3.2 0 1 0-.6 0m1.9.9a.3.2 0 1 0 .6 0a.3.2 0 1 0-.6 0m1.6 0a.3.2 0 1 0 .6 0a.3.2 0 1 0-.6 0m-.8.8a.3.2 0 1 0 .6 0a.3.2 0 1 0-.6 0m-2-.5a.3.2 0 1 0 .6 0a.3.2 0 1 0-.6 0");
}

.hvviuibdn {
  fill: var(--svg-color--bd704b, #bd704b);
  d: path("M15.3 25.7s.3 2.8 1.2 3.3c0 0-4.5.4-4.4-.9l.7-2.9z");
}

.i0-jillya {
  fill: var(--svg-color--bd704b, #bd704b);
  d: path("M17.4 18.8s-1.8 1.6-1.7 2.7c.1 1 4.4.8.6 1.9c-1 .3-1 2-.2 2.3s-3.2-.4-3.2-1.7c.1-1.3.6-3.7-.7-4.6c0 0 3.3 1.2 5.2-.6");
}

.i3ahnrbre {
  fill: var(--svg-color--ae4747, #ae4747);
  d: path("M16 30C8.3 30 2 23.7 2 16S8.3 2 16 2s14 6.3 14 14s-6.3 14-14 14m0-26.1C9.4 3.9 3.9 9.4 3.9 16S9.4 28.1 16 28.1S28.1 22.6 28.1 16S22.7 3.9 16 3.9");
}

.igsf0ybly {
  fill: var(--svg-color--bd704b, #bd704b);
}

.j4-uq8btj {
  d: path("M16.2 8.9s-1-.6-.2-1c1.1-.7 2.3.4 2.5.9c0 0-1.3-1.2-2.3-.7c-.5.4 0 .8 0 .8m-4.4-.8s0-.2-.2-.2c-.1-.1-.4-.1-.6-.1s-.3 0-.4.3c0 0 0-.4.5-.6c.1-.1.2-.1.4-.1s.5.1.7.2s.3.4.3.7c-.1.3-.2.5-.4.6c-.1 0-.1.1-.1 0v-.2q.2-.2 0-.3c-.1-.1-.1-.2-.2-.3m-1.6 8.8s1 3.5 4.9 2.6c3.5-.8 4-3.8 4-3.8c.2.7-.7 4.8-5.5 4.4c-3.5-.3-3.4-3.2-3.4-3.2");
}

.mt6ireetv {
  fill: var(--svg-color--ae4747, #ae4747);
  d: path("M12.8 23.9s3.5 1.7 7.1-.3c2.7-1.4 3.5-3 3.3-3.4c0 0 .7 0 1.3.9c.5.7-.3 2.8-4.2 4.5c-3.7 1.5-7 .6-7.7-.1c-.6-.4.2-1.6.2-1.6");
}

.oye3yvdwu {
  fill: var(--svg-color--6a2525, #6a2525);
  d: path("M9.6 14.7c-.1-.1-.1-.4 0-.5c.1-.2.2-.2.2-.2c.4-.1.8.1 1.1.5c.2.2.1.5-.1.6c-.3.1-.7.2-1 .1c0-.1-.1-.3-.2-.5m-1.2 0c.1-.1.1-.4 0-.5c-.1-.2-.2-.2-.2-.2c-.3-.1-.7.1-.9.5c-.3.2-.2.5 0 .6s.6.2.7.1c.3 0 .4-.3.4-.5");
}

.pf3xmkbrk {
  fill: var(--svg-color--f2c57e, #f2c57e);
  d: path("M12.5 9.7s-3 2.2-4.3 2.7s-1 1.8.6 3.1s6-2 3.7-6");
}

.shyt6vbvw {
  fill: var(--svg-color--bd704b, #bd704b);
  d: path("M8 14.7s1.1 1.3.5 2.6c-.5.9 0 2.7 1.8 2.2c0 0-2.1.1-1.2-2.1c.2-.8.2-2-1-2.7m9.8-8.3s3.4 1.3 2.1 8.8c-.5 4 1.5 3.6 2 3.4c.5-.4.5-1.7 1.4-2.2c.9-.7 3.3-2.8 2.1-4.9s-2.3-1.7-3.2-3c-.7-1.2-1.1-1.4-2-1.4c-.6-.2-1.5-1.2-2.4-.7");
}

.t69lbwzco {
  d: path("M10.9 18.6s-.1 1.4-2.1.7c0 0 1 1.1 2.2-.1c.5-.6 0-.6 0-.6m-3-5c-.4 0-.4-.5-.3-.7c.2-.2.6-.4.8-.6c1.5-.7 3-1.5 4.1-2.8c0 0-3.3 2.2-4.9 2.9c-.9.3.1 1.2.1 1.2");
}

.u0gzo0bzf {
  fill: var(--svg-color--ae4747, #ae4747);
  d: path("M7.4 12.9c-.6.6.3 2.1 1.3 2.5c1.1.6 2.9-1.5 2.5-2.1c-.2-.7-2.7-1.4-3.8-.4");
}

.ww17tnp-k {
  d: path("M18.7 6.7s-3.6-1.9-6.6.2s-.6 1.8-2.4 4.5s-.4 8.6 5.4 8.8s5.6-11 5.6-11s-.7-2.3-2-2.5");
}

.yv_si9bjq {
  fill: var(--svg-color--bd704b, #bd704b);
  d: path("M21 17.9s1.3 3.3 5.4 5.8l.4-.7s-3.5-1-5.3-5.1s-.5 0-.5 0M13.7 6.2s-2.4 1-1.3 8.4c.4 4-1.3 3.7-1.7 3.3s1-2.4.3-3s-1.9-.2-2.9-2.2c-1.3-2.6.2-1.5 1.4-3.8c.8-1.7 1.5-2.6 2.2-2.5c.8.2 1.3-.8 2-.2");
}
</style><path class="dtbywnidy"/><path class="hvviuibdn"/><path class="gr4e1u1bz"/><path class="yv_si9bjq"/><g class="bsh9rbbbv"><path class="bj0oorbji"/><path class="ww17tnp-k"/></g><path class="i0-jillya"/><path class="mt6ireetv"/><path class="dyaacn0ne"/><path class="pf3xmkbrk"/><path class="shyt6vbvw"/><path class="dcdaswwyk"/><g class="igsf0ybly"><path class="j4-uq8btj"/><path class="t69lbwzco"/></g><path class="u0gzo0bzf"/><path class="oye3yvdwu"/><path class="i3ahnrbre"/><path class="h3u_5ebdr"/>`,
		"fallback": "vscode-icons:file-type-wally",
	});
}

export default Component;
