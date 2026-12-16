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
		"content": `<style>.c88aw6ycw {
  fill: var(--svg-color--949494, #949494);
  d: path("m24 2.1l5.6 5.77v22.06H8.8V30h20.87V7.95z");
}

.hcmxdslms {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.97 2v5.87h5.63z");
}

.hv2dprbyh {
  stop-color: var(--svg-color--b3b3b3, #b3b3b3);
}

.k1uw_8bam {
  fill: var(--svg-color--909090, #909090);
  d: path("M22.46 3.43H8.74v6.83h13.72z");
}

.kclytlz6z {
  fill: var(--svg-color--030100, #030100);
  d: path("M2.33 3.38h20.08v6.83H2.33z");
}

.l_6q36hdv {
  fill: var(--svg-color--fe7814, #fe7814);
  d: path("M10 7.3H8.78v.84h1.37v1H7.86V4.6h2.22v1h-1.3v.73H10zm1.16-2.63a6 6 0 0 1 1.13-.1a1.4 1.4 0 0 1 1.08.36a1.6 1.6 0 0 1 .39 1.1a1.8 1.8 0 0 1-.33 1.11a1.4 1.4 0 0 1-1.14.47h-.22v1.53h-.91Zm.91 2l.2.01a.56.56 0 0 0 .59-.63a.5.5 0 0 0-.52-.57l-.27.03Zm2.7 1.26a1.7 1.7 0 0 0 .9.28q.46-.01.46-.37c0-.36-.15-.35-.53-.52a1.45 1.45 0 0 1-.96-1.37A1.32 1.32 0 0 1 16 4.53a2 2 0 0 1 .93.24l-.2.96a1.4 1.4 0 0 0-.74-.2q-.43.01-.43.32c0 .23.18.32.6.54a1.4 1.4 0 0 1 .9 1.36a1.36 1.36 0 0 1-1.46 1.46a2 2 0 0 1-1-.28Z");
}

.m2s1bpbdu {
  stop-color: var(--svg-color--e6e6e6, #e6e6e6);
}

.nn7cbu2dy {
  fill: var(--svg-color--666, #666);
  d: path("m22.4 27.2l-.1-.1c.01-.03 3.86-5.57-.2-9.6s-9.4.1-9.44.16l-.1-.14c.05-.05 5.5-4.29 9.67-.15s.23 9.8.2 9.85");
}

.qzcjolxft {
  fill: var(--svg-color--999, #999);
  d: path("M17.55 12.82h.75v.75h-.75zm8.4 8.37h.76v.75h-.75z");
}

.rtw7-obwc {
  fill: var(--svg-color--949494, #949494);
  d: path("M8.74 3.43H2.38v6.83h6.36z");
}

.spg6_ac1v {
  fill: var(--svg-color--909090, #909090);
  d: path("M23.9 2.07v5.88h5.63z");
}

.t826vkxnh {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h.75v.75H0z");
}

.tedpkacdz {
  fill: var(--svg-color--gray, gray);
  d: path("M.9.9H-.15V-.15H.9ZM.15.6H.6V.15H.15Z");
}

.ukegafbep {
  d: path("M23.9 7.95V2.1l5.63 5.85zM24 2H8.74v1.4h13.7v6.86H8.74v19.67H29.6V7.87l-5.56-5.8z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.wbetiacfd {
  fill: var(--svg-color--999, #999);
  d: path("m17.86 13.26l.13-.13l8.4 8.37l-.12.13z");
}

.xcdy0n09f {
  d: path("M12.6 17.6s5.4-4.3 9.6-.2s.15 9.77.15 9.77Z");
}

.y-kkxsbkb {
  stop-color: var(--svg-color--f2f2f2, #f2f2f2);
}
</style><defs><linearGradient id="SVGET69QFWR" x1="10" x2="26" y1="30" y2="5" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="m2s1bpbdu"/></linearGradient><linearGradient id="SVGZuvYNdpz" x1="25" x2="16" y1="25" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="hv2dprbyh"/><stop offset="1" class="y-kkxsbkb"/></linearGradient><g id="SVGWX2FFbwG"><path class="t826vkxnh"/><path class="tedpkacdz"/></g></defs><path class="c88aw6ycw"/><path fill="url(#SVGET69QFWR)" class="ukegafbep"/><path class="spg6_ac1v"/><path class="hcmxdslms"/><path class="rtw7-obwc"/><path class="k1uw_8bam"/><path class="kclytlz6z"/><path class="l_6q36hdv"/><path fill="url(#SVGZuvYNdpz)" class="xcdy0n09f"/><path class="nn7cbu2dy"/><path class="wbetiacfd"/><use x="21.8" y="17.06" href="#SVGWX2FFbwG"/><use x="12.23" y="17.21" href="#SVGWX2FFbwG"/><use x="21.97" y="26.8" href="#SVGWX2FFbwG"/><path class="qzcjolxft"/>`,
		"fallback": "vscode-icons:file-type-eps",
	});
}

export default Component;
